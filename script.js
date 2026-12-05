/* ==========================================
   PORTFOLIO WEBSITE
   Single-page navigation functionality
========================================== */

// Select all portfolio sections and navigation links.
const pageSections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll(".nav-links a");

// Update the active navigation link.
function updateActiveLink(sectionId) {
  navLinks.forEach((link) => {
    const linkSection = link.getAttribute("href").substring(1);

    if (linkSection === sectionId) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });
}

// Display the selected section and hide all others.
function showSection(sectionId) {
  const targetSection = document.getElementById(sectionId);

  // Make sure the requested section exists.
  if (!targetSection || !targetSection.classList.contains("page-section")) {
    return;
  }

  // Hide all sections before displaying the selected one.
  pageSections.forEach((section) => {
    section.classList.remove("active");
  });

  targetSection.classList.add("active");

  // Highlight the navigation link for the current section.
  updateActiveLink(sectionId);

  // Start the visitor at the top of the selected page.
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Handle navigation links throughout the website.
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');

  if (!link) return;

  const sectionId = link.getAttribute("href").substring(1);
  const targetSection = document.getElementById(sectionId);

  // Only intercept links that point to portfolio sections.
  if (!targetSection || !targetSection.classList.contains("page-section")) {
    return;
  }

  event.preventDefault();

  showSection(sectionId);

  // Update browser history for Back and Forward navigation.
  history.pushState(null, "", `#${sectionId}`);
});

// Handle browser Back and Forward navigation.
window.addEventListener("popstate", () => {
  const sectionId = window.location.hash.substring(1);

  showSection(sectionId || "home");
});

// Always display Home when the website initially opens.
showSection("home");
