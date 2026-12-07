(function () {
  "use strict";

  var header = document.querySelector("[data-header]");
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector("[data-nav-toggle]");
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Header state --------------------------------------------------------- */
  function syncHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 6);
  }

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  /* Mobile navigation ---------------------------------------------------- */
  if (nav && toggle) {
    var isOpen = function () {
      return toggle.getAttribute("aria-expanded") === "true";
    };

    var openNav = function () {
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
      nav.classList.add("is-open");
      document.body.classList.add("no-scroll");
    };

    var closeNav = function (returnFocus) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      nav.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
      if (returnFocus) toggle.focus();
    };

    toggle.addEventListener("click", function () {
      if (isOpen()) closeNav(false);
      else openNav();
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (isOpen()) closeNav(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) closeNav(true);
    });

    document.addEventListener("click", function (event) {
      if (!isOpen()) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      closeNav(false);
    });

    var desktopQuery = window.matchMedia("(min-width: 961px)");
    var handleDesktop = function (event) {
      if (event.matches && isOpen()) closeNav(false);
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleDesktop);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleDesktop);
    }
  }

  /* Reveal on scroll ----------------------------------------------------- */
  var revealItems = document.querySelectorAll(".reveal");

  if (revealItems.length) {
    if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );

      revealItems.forEach(function (item) {
        observer.observe(item);
      });
    } else {
      revealItems.forEach(function (item) {
        item.classList.add("is-visible");
      });
    }
  }

  /* Footer year ---------------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });

  /* Contact form --------------------------------------------------------- */
  var form = document.querySelector("[data-contact-form]");
  var status = document.querySelector("[data-form-status]");

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var company = String(data.get("company") || "").trim();
      var phone = String(data.get("phone") || "").trim();
      var interest = String(data.get("interest") || "").trim();
      var message = String(data.get("message") || "").trim();

      var subject = "Krispay enquiry — " + name + (company ? " (" + company + ")" : "");
      var body = [
        "Name: " + name,
        "Email: " + email,
        "Company: " + (company || "—"),
        "Phone: " + (phone || "—"),
        "Interested in: " + (interest || "—"),
        "",
        message
      ].join("\r\n");

      status.textContent =
        "Your email app should open with your message ready to send. If it doesn't, email info@krispay.net directly.";
      status.classList.add("is-visible");

      window.location.href =
        "mailto:info@krispay.net?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
    });
  }
})();
