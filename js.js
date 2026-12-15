
// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("show");

        const isOpen = navbar.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close navigation after clicking a link

    navbar.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            navbar.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";

        });

    });
}


// =====================================
// 2. DARK AND LIGHT MODE
// =====================================

const themeToggle = document.getElementById("themeToggle");

function updateThemeButton() {

    if (!themeToggle) return;

    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark ? "☀️" : "🌙";

}

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

updateThemeButton();

if (themeToggle) {

    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        const theme = document.body.classList.contains("dark-mode")
            ? "dark"
            : "light";

        localStorage.setItem("portfolioTheme", theme);

        updateThemeButton();

    });

}


// =====================================
// 3. SCROLL REVEAL ANIMATIONS
// =====================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function(element) {

        observer.observe(element);

    });

} else {

    revealElements.forEach(function(element) {

        element.classList.add("visible");

    });

}


// =====================================
// 4. AUTOMATIC COPYRIGHT YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// =====================================
// 5. CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();

        const status = document.getElementById("formStatus");

        if (!name || !email || !subject || !message) {

            status.textContent = "Please complete all fields.";

            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            status.textContent = "Please enter a valid email address.";

            return;

        }

        const recipient = "yourname@example.com";

        const body = `Name: ${name}
Email: ${email}

Message:
${message}`;

        const mailtoLink =
            `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        status.textContent =
            "Opening your email application. Please send the prepared message.";

        window.location.href = mailtoLink;

    });

}


// =====================================
// 6. ACTIVE NAVIGATION
// =====================================

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("#navbar a").forEach(function(link) {

    const linkPage = link.getAttribute("href");

    if (
        linkPage === currentPage ||
        (currentPage === "" && linkPage === "home.html")
    ) {

        link.classList.add("active");

    } else {

        link.classList.remove("active");

    }

});
