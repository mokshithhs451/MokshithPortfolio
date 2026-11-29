
// Theme toggle
const themeButton = document.getElementById("themeBtn");

const savedTheme = localStorage.getItem("portfolio-theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);

function updateThemeButton() {
  if (themeButton) {
    themeButton.textContent =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "☀️"
        : "🌙";
  }
}

updateThemeButton();

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const current =
      document.documentElement.getAttribute("data-theme");

    const next = current === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);

    updateThemeButton();
  });
}

// Mobile navigation
const menuButton = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuButton.textContent =
      navLinks.classList.contains("open") ? "✕" : "☰";
  });
}

// Highlight current page
const currentPage =
  window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-links a").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// Animated background particles on every page
const particles = document.createElement("div");
particles.className = "background-particles";

for (let i = 0; i < 7; i++) {
  const particle = document.createElement("span");
  particle.className = "particle";
  particles.appendChild(particle);
}

document.body.prepend(particles);
