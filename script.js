// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");

const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("show");

    const icon = menuToggle.querySelector("i");

    if (navMenu.classList.contains("show")) {

        icon.classList.replace("fa-bars", "fa-xmark");

    } else {

        icon.classList.replace("fa-xmark", "fa-bars");

    }

});


// CLOSE MENU WHEN LINK IS CLICKED

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("show");

        menuToggle.querySelector("i").classList.replace("fa-xmark", "fa-bars");

    });

});


// ==============================
// PORTFOLIO FILTER FUNCTION
// ==============================

const filterButtons = document.querySelectorAll(".filter-btn");

const portfolioItems = document.querySelectorAll(".portfolio-item");


filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Remove active class from all buttons

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate clicked button

        this.classList.add("active");

        // Get selected category

        const filterValue = this.dataset.filter;


        // Filter portfolio projects

        portfolioItems.forEach(item => {

            const categories = item.dataset.category.split(" ");

            if (
                filterValue === "all" ||
                categories.includes(filterValue)
            ) {

                item.classList.remove("is-hidden");

            } else {

                item.classList.add("is-hidden");

            }

        });

    });

});

// BACK TO TOP BUTTON

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// PRICING QUOTATION BUTTONS

const quoteButtons = document.querySelectorAll(".quote-btn");

const serviceSelect = document.getElementById("service");

quoteButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const service = button.getAttribute("data-service");

        serviceSelect.value = service;

    });

});


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const service = document.getElementById("service").value;

    const message = document.getElementById("message").value.trim();

    if (!name || !email || !service || !message) {

        alert("Please complete all fields.");

        return;

    }

    alert("Thank you for contacting FAZE Creative Studios! We will connect your enquiry service shortly.");

});


// WHATSAPP CONFIGURATION

// Replace with your actual business WhatsApp number.

const whatsappNumber = "234XXXXXXXXXX";

const whatsappLink = document.getElementById("whatsapp-link");

whatsappLink.href = `https://wa.me/${whatsappNumber}`;


// EMAIL CONFIGURATION

// Replace with your actual business Gmail.

const businessEmail = "yourbusiness@gmail.com";

const emailLink = document.getElementById("email-link");

emailLink.href = `mailto:${businessEmail}`;
























