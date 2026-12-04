/* ==============================
   NIVETHA B S — PORTFOLIO
   JavaScript Functionality
================================= */


/* Mobile Navigation */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");


/* Open and Close Mobile Menu */

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        menuToggle.classList.toggle("active");

        navLinks.classList.toggle("active");

        document.body.classList.toggle("menu-open");

    });

}


/* Close Menu When a Navigation Link Is Clicked */

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        if (menuToggle && navLinks) {

            menuToggle.classList.remove("active");

            navLinks.classList.remove("active");

            document.body.classList.remove("menu-open");

        }

    });

});


/* Close Menu Using Escape Key */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        if (menuToggle && navLinks) {

            menuToggle.classList.remove("active");

            navLinks.classList.remove("active");

            document.body.classList.remove("menu-open");

        }

    }

});


/* Automatically Update Footer Year */

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* Portfolio Loaded */

console.log("Nivetha's portfolio loaded successfully!");