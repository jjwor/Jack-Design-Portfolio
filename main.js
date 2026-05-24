/* ============================================================
   JACK WOROBEL PORTFOLIO — main.js
   Accessible filter logic with live-region announcements
   ============================================================ */

(function () {
  "use strict";

  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".card[data-category]");
  const announce = document.getElementById("filter-announce");

  /**
   * Apply a filter: show matching cards, hide others,
   * update button pressed states, announce result to screen readers.
   */
  function applyFilter(filterValue) {
    let visibleCount = 0;

    cards.forEach(function (card) {
      const category = card.getAttribute("data-category");
      const match = filterValue === "all" || category === filterValue;

      if (match) {
        card.removeAttribute("hidden");
        visibleCount++;
      } else {
        card.setAttribute("hidden", "");
      }
    });

    // Update aria-pressed on all buttons
    filterButtons.forEach(function (btn) {
      const isActive = btn.getAttribute("data-filter") === filterValue;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      btn.classList.toggle("active", isActive);
    });

    // Announce to screen readers
    const label =
      filterValue === "all"
        ? "All projects"
        : filterValue + " projects";

    announce.textContent =
      "Showing " + visibleCount + " " + (visibleCount === 1 ? "project" : "projects") +
      (filterValue === "all" ? "." : " in " + filterValue + ".");
  }

  // Attach click handlers
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");
      applyFilter(filter);
    });
  });

  // Keyboard: Enter / Space already fires click on <button>,
  // but ensure arrow-key navigation between filter buttons
  filterButtons.forEach(function (btn, index) {
    btn.addEventListener("keydown", function (e) {
      let targetIndex = null;

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        targetIndex = (index + 1) % filterButtons.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        targetIndex = (index - 1 + filterButtons.length) % filterButtons.length;
      } else if (e.key === "Home") {
        targetIndex = 0;
      } else if (e.key === "End") {
        targetIndex = filterButtons.length - 1;
      }

      if (targetIndex !== null) {
        e.preventDefault();
        filterButtons[targetIndex].focus();
      }
    });
  });

  // Animate cards in on page load (respects prefers-reduced-motion via CSS)
  // Cards are already stagger-animated via CSS animation-delay.
  // Re-trigger animation when filter changes so newly-shown cards animate in.
  function reanimateVisible() {
    cards.forEach(function (card) {
      if (!card.hasAttribute("hidden")) {
        card.style.animation = "none";
        // Force reflow
        void card.offsetWidth;
        card.style.animation = "";
      }
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", reanimateVisible);
  });

})();
