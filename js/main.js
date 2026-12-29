
/* =========================================
   PIXEL & BREW - MAIN JAVASCRIPT
   ========================================= */

   document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("primary-navigation");

    // Mobile navigation menu

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("is-open");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        // Close menu after selecting a navigation link

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("is-open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute("aria-label", "Open navigation menu");

                menuToggle.textContent = "☰";

            });

        });

        // Close menu when Escape is pressed

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                navigation.classList.remove("is-open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute("aria-label", "Open navigation menu");

                menuToggle.textContent = "☰";

            }

        });

    }

});
