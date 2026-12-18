// Mobile Navigation

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    const root = document.documentElement;
    const savedTheme = localStorage.getItem("portfolio-theme");

    root.dataset.theme =
        savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";

    const updateThemeButton = function () {
        const isLightTheme = root.dataset.theme === "light";
        const nextTheme = isLightTheme ? "dark" : "light";

        themeToggle.textContent = isLightTheme ? "☾" : "☀";
        themeToggle.setAttribute("aria-label", "Switch to " + nextTheme + " theme");
        themeToggle.setAttribute("title", "Switch to " + nextTheme + " theme");
        themeToggle.setAttribute("aria-pressed", String(isLightTheme));
    };

    updateThemeButton();

    themeToggle.addEventListener("click", function () {
        const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
        root.dataset.theme = nextTheme;
        localStorage.setItem("portfolio-theme", nextTheme);
        updateThemeButton();
    });
}

const currentYear = document.getElementById("current-year");
if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isExpanded = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isExpanded);
    });

    // Close menu after clicking a link

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });
}

const contactForm = document.getElementById("contact-email-form");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const subject = String(formData.get("subject"));
        const body = [
            "Name: " + String(formData.get("name")),
            "Email: " + String(formData.get("email")),
            "",
            String(formData.get("message")),
        ].join("\n");
        const mailto = "mailto:saranyaprabakaran84@gmail.com"
            + "?subject=" + encodeURIComponent(subject)
            + "&body=" + encodeURIComponent(body);

        window.location.href = mailto;
    });
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const progressBar = document.createElement("div");
const progressFill = document.createElement("span");
progressBar.className = "scroll-progress";
progressBar.setAttribute("aria-hidden", "true");
progressBar.appendChild(progressFill);
document.body.appendChild(progressBar);

function updateScrollProgress() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0
        ? Math.min(window.scrollY / scrollableHeight, 1)
        : 0;
    progressFill.style.transform = "scaleX(" + progress + ")";

    const sections = Array.from(document.querySelectorAll("main > section[id]"));
    let activeSection = sections[0];
    sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) {
            activeSection = section;
        }
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        const isActive = activeSection
            && link.getAttribute("href") === "#" + activeSection.id;
        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

if (!prefersReducedMotion) {
    const roleTitle = document.querySelector(".hero h1 span");
    if (roleTitle) {
        const titlePrefix = roleTitle.previousSibling;
        const prefixText = titlePrefix ? titlePrefix.textContent : "";
        const roleText = roleTitle.textContent;
        const fullTitleText = prefixText + roleText;

        if (titlePrefix) {
            titlePrefix.textContent = "";
        }
        roleTitle.textContent = "";
        roleTitle.classList.add("typing");

        let characterIndex = 0;
        const typingTimer = window.setInterval(function () {
            const character = fullTitleText.charAt(characterIndex);
            if (characterIndex < prefixText.length && titlePrefix) {
                titlePrefix.textContent += character;
            } else {
                roleTitle.textContent += character;
            }
            characterIndex += 1;

            if (characterIndex >= fullTitleText.length) {
                window.clearInterval(typingTimer);
                window.setTimeout(function () {
                    roleTitle.classList.remove("typing");
                }, 2000);
            }
        }, 65);
    }

    if ("IntersectionObserver" in window) {
        const revealSelector = [
            ".section-title",
            ".skill-card",
            ".project-card",
            ".education-card",
            ".contact-heading",
            ".contact-info",
            ".contact-form",
        ].join(", ");

        document.querySelectorAll(".skill-grid, .card-container, .contact-layout")
            .forEach(function (container) {
                const rowIndexes = new Map();
                Array.from(container.children).forEach(function (card) {
                    const rowTop = card.offsetTop;
                    const columnIndex = rowIndexes.get(rowTop) || 0;
                    card.style.setProperty("--reveal-delay", (columnIndex * 100) + "ms");
                    rowIndexes.set(rowTop, columnIndex + 1);
                });
            });

        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        document.querySelectorAll(revealSelector).forEach(function (element) {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    }
}