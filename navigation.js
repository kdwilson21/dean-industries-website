document.addEventListener("DOMContentLoaded", async function () {

    const container = document.getElementById("site-header");

    if (!container) return;

    try {

        const response = await fetch("/header.html");

        if (!response.ok) {
            throw new Error("Could not load navigation");
        }

        container.innerHTML = await response.text();

        const button = document.getElementById("menuBtn");
        const menu = document.getElementById("mobileMenu");

        button.addEventListener("click", function () {

            menu.classList.toggle("show");

            const isOpen = menu.classList.contains("show");

            button.innerHTML = isOpen ? "&times;" : "☰";

            button.setAttribute("aria-expanded", isOpen);

        });

        menu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", function () {
                menu.classList.remove("show");
                button.innerHTML = "☰";
                button.setAttribute("aria-expanded", "false");
            });

        });

    } catch (error) {

        console.error("Navigation loading error:", error);

    }

});
