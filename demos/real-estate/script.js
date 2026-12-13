
// AURELIA ESTATES - Navigation, Property Search and Enquiry

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// Property search
const propertySearch = document.getElementById("propertySearch");
const searchMessage = document.getElementById("searchMessage");

if (propertySearch && searchMessage) {
    propertySearch.addEventListener("submit", function(event) {
        event.preventDefault();

        const type = document.getElementById("propertyType").value;
        const location = document.getElementById("propertyLocation").value.trim().toLowerCase();
        const budget = document.getElementById("propertyBudget").value;

        const properties = document.querySelectorAll(".property-card");
        let visibleCount = 0;

        properties.forEach(property => {
            const matchesType = !type || property.dataset.type === type;
            const matchesLocation = !location ||
                property.dataset.location.toLowerCase().includes(location);
            const matchesBudget = !budget || property.dataset.budget === budget;

            const matches = matchesType && matchesLocation && matchesBudget;

            property.style.display = matches ? "" : "none";

            if (matches) {
                visibleCount++;
            }
        });

        searchMessage.textContent = visibleCount
            ? `${visibleCount} sample property listing(s) found.`
            : "No sample listings match those filters. Try changing your search.";

        document.getElementById("properties").scrollIntoView({
            behavior: "smooth"
        });
    });
}

// Property enquiry demonstration form
const enquiryForm = document.getElementById("propertyEnquiry");
const formMessage = document.getElementById("formMessage");

if (enquiryForm && formMessage) {
    enquiryForm.addEventListener("submit", function(event) {
        event.preventDefault();

        formMessage.textContent =
            "This is a portfolio demonstration. No enquiry has been sent or stored. Connect a secure backend before accepting real enquiries.";
    });
}
