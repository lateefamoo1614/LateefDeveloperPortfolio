
/* =========================================================
   LATEEF AMOO — PERSONAL DEVELOPER PORTFOLIO
   MAIN JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";


    /* =====================================================
       1. AUTOMATIC FOOTER YEAR
    ===================================================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* =====================================================
       2. SELECT WEBSITE ELEMENTS
    ===================================================== */

    const navigationLinks = document.querySelectorAll(
        ".navigation a"
    );

    const pageSections = document.querySelectorAll(
        "main section[id]"
    );

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================================
       3. SMOOTH SCROLLING
    ===================================================== */

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                event.preventDefault();
                return;
            }

            let targetSection;

            try {
                targetSection = document.querySelector(targetId);
            } catch (error) {
                return;
            }

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: reduceMotion ? "auto" : "smooth",
                    block: "start"
                });

                // Update the URL without reloading the page.
                if (history.replaceState) {
                    history.replaceState(null, "", targetId);
                }

            }

        });

    });


    /* =====================================================
       4. ACTIVE NAVIGATION LINK
    ===================================================== */

    function updateActiveNavigation() {

        let currentSection = "";

        const scrollPosition = window.scrollY + 180;

        pageSections.forEach(function (section) {

            const sectionTop =
                section.getBoundingClientRect().top + window.scrollY;

            if (scrollPosition >= sectionTop) {
                currentSection = section.id;
            }

        });

        navigationLinks.forEach(function (link) {

            const targetId = link.getAttribute("href");

            const isActive = targetId === "#" + currentSection;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    let scrollScheduled = false;

    window.addEventListener("scroll", function () {

        if (!scrollScheduled) {

            window.requestAnimationFrame(function () {

                updateActiveNavigation();

                scrollScheduled = false;

            });

            scrollScheduled = true;

        }

    }, { passive: true });

    updateActiveNavigation();


    /* =====================================================
       5. SCROLL REVEAL ANIMATIONS
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-card, " +
        ".about-text, " +
        ".skill-card, " +
        ".project-card, " +
        ".service-card, " +
        ".journey-item, " +
        ".intro-content, " +
        ".contact-content"
    );

    if ("IntersectionObserver" in window && !reduceMotion) {

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }

        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("visible");

        });

    }


    /* =====================================================
       6. MOBILE NAVIGATION LINK HANDLING
    ===================================================== */

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navigationLinks.forEach(function (otherLink) {

                otherLink.classList.remove("active");

            });

            link.classList.add("active");

        });

    });


    /* =====================================================
       7. WHATSAPP CONTACT FUNCTIONALITY
    ===================================================== */

    const whatsappNumber = "2347054161155";

    const whatsappMessage =
        "Hello Lateef Amoo. I visited your developer portfolio " +
        "and would like to discuss a project or opportunity with you.";

    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(whatsappMessage);

    const whatsappButtons = document.querySelectorAll(
        ".whatsapp-button"
    );

    whatsappButtons.forEach(function (button) {

        button.setAttribute("href", whatsappURL);

        button.setAttribute("target", "_blank");

        button.setAttribute(
            "rel",
            "noopener noreferrer"
        );

    });


    /* =====================================================
       8. EXTERNAL LINK SECURITY
    ===================================================== */

    const externalLinks = document.querySelectorAll(
        'a[target="_blank"]'
    );

    externalLinks.forEach(function (link) {

        link.setAttribute(
            "rel",
            "noopener noreferrer"
        );

    });


    /* =====================================================
       9. PROJECT CARD HOVER INTERACTIONS
    ===================================================== */

    const projectCards = document.querySelectorAll(
        ".project-card"
    );

    projectCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {

            card.classList.add("project-hover");

        });

        card.addEventListener("mouseleave", function () {

            card.classList.remove("project-hover");

        });

    });


    /* =====================================================
       10. PREVENT EMPTY LINKS
    ===================================================== */

    const emptyLinks = document.querySelectorAll(
        'a[href="#"]'
    );

    emptyLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

        });

    });


    /* =====================================================
       11. WEBSITE INITIALIZATION
    ===================================================== */

    console.log(
        "Lateef Amoo Portfolio loaded successfully."
    );

});
