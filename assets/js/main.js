/* =========================================================
   Bread Fruit Pvt. Ltd. - Main JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Sticky Header Shadow & Back-to-Top Button
  const siteHeader = document.getElementById("siteHeader");
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", function () {
    if (siteHeader) {
      if (window.scrollY > 20) {
        siteHeader.classList.add("scrolled");
      } else {
        siteHeader.classList.remove("scrolled");
      }
    }

    if (backToTop) {
      if (window.scrollY > 320) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    }
  });

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 3. Experience Page Category Filter & Search
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectSearch = document.getElementById("projectSearch");
  const filterableItems = document.querySelectorAll("[data-category]");
  const noResultsNotice = document.getElementById("noResultsNotice");

  let activeCategory = "all";
  let searchTerm = "";

  function applyProjectFilters() {
    if (!filterableItems.length) return;
    let visibleCount = 0;

    filterableItems.forEach(function (item) {
      const itemCategory = item.getAttribute("data-category") || "";
      const itemText = item.textContent.toLowerCase();
      const matchesCategory = activeCategory === "all" || itemCategory === activeCategory;
      const matchesSearch = !searchTerm || itemText.indexOf(searchTerm) !== -1;

      if (matchesCategory && matchesSearch) {
        item.style.display = "";
        visibleCount++;
      } else {
        item.style.display = "none";
      }
    });

    if (noResultsNotice) {
      noResultsNotice.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-filter") || "all";
      applyProjectFilters();
    });
  });

  if (projectSearch) {
    projectSearch.addEventListener("input", function (e) {
      searchTerm = e.target.value.trim().toLowerCase();
      applyProjectFilters();
    });
  }

  // 4. Expandable Services Provided Panels on Detailed Experience Cards
  const toggleButtons = document.querySelectorAll(".services-toggle");
  toggleButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetId = btn.getAttribute("data-target");
      const panel = document.getElementById(targetId);
      if (!panel) return;
      const isOpen = panel.classList.toggle("open");
      btn.textContent = isOpen
        ? "Hide Actual Services Provided ▲"
        : "View Actual Services Provided ▼";
    });
  });

  // 5. Contact Form Client-Side Confirmation
  const contactForm = document.getElementById("contactForm");
  const formNotice = document.getElementById("formNotice");

  if (contactForm && formNotice) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      formNotice.classList.add("visible");
      contactForm.reset();
    });
  }
});
