/**
 * layout.js
 * ---------------------------------------------------------------------------
 * Shared layout helpers used by every CyberSafe Campus page.
 *
 * The header and footer are static HTML for now, so these helpers only enhance
 * what is already on the page. Every function guards against missing elements,
 * because all pages load this file even when they omit a widget.
 *
 * Public API: window.CyberSafeLayout
 */
(function () {
    "use strict";

    var NAV_LINK_SELECTOR = ".nav-links a";
    var BRAND_SELECTOR = ".brand";

    /**
     * Return the current page filename, e.g. "quiz.html" or "index.html".
     * @returns {string}
     */
    function getCurrentPage() {
        var path = window.location.pathname;
        var file = path.substring(path.lastIndexOf("/") + 1);
        return file || "index.html";
    }

    /**
     * Reduce an href to a comparable filename: strips query strings, hashes
     * and any directory prefix.
     * @param {string|null} href
     * @returns {string}
     */
    function normalizeHref(href) {
        if (!href) {
            return "";
        }
        var clean = href.split("#")[0].split("?")[0];
        return clean.substring(clean.lastIndexOf("/") + 1);
    }

    /**
     * Mark the navigation link that matches the current page.
     * Applies both `.active` (visual style) and `aria-current="page"`
     * (screen-reader semantics), and clears stale state from other links.
     */
    function markActiveNavLink() {
        var currentPage = getCurrentPage();

        var links = document.querySelectorAll(NAV_LINK_SELECTOR);
        Array.prototype.forEach.call(links, function (link) {
            var isActive = normalizeHref(link.getAttribute("href")) === currentPage;
            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        // The nav has no "Home" item, so mark the brand link on index.html.
        var brands = document.querySelectorAll(BRAND_SELECTOR);
        Array.prototype.forEach.call(brands, function (brand) {
            if (currentPage === "index.html") {
                brand.setAttribute("aria-current", "page");
            } else {
                brand.removeAttribute("aria-current");
            }
        });
    }

    /**
     * Flag the nav as scrollable when its links overflow on narrow screens.
     * The CSS already allows horizontal scrolling; this hook lets teammates
     * add a fade or "swipe" affordance later.
     *
     * TODO: style `.nav-links[data-scrollable="true"]` (e.g. edge fade) or
     * replace the overflow row with a hamburger menu.
     */
    function markScrollableNav() {
        var nav = document.querySelector(".nav-links");
        if (!nav) {
            return;
        }

        function update() {
            nav.dataset.scrollable = nav.scrollWidth > nav.clientWidth ? "true" : "false";
        }

        update();
        window.addEventListener("resize", update, { passive: true });
    }

    /**
     * Keep a footer copyright year current when the markup opts in with
     * `data-footer-year` on the year element.
     *
     * TODO: change the footer copy in the HTML to something like
     * <span data-footer-year>2026</span> to enable this automatically.
     */
    function updateFooterYear() {
        var yearElement = document.querySelector("[data-footer-year]");
        if (!yearElement) {
            return;
        }
        yearElement.textContent = String(new Date().getFullYear());
    }

    /**
     * Optional hook for rendering a shared nav/footer from one place.
     *
     * TODO: if the team decides to stop duplicating header/footer markup in
     * every HTML file, build the shared markup here and mount it into
     * `[data-shared-header]` / `[data-shared-footer]` containers. Until then
     * this intentionally does nothing so the static HTML keeps working.
     */
    function mountSharedLayout() {
        // Intentionally empty: pages currently ship static header/footer markup.
    }

    /**
     * Run all layout helpers. Safe to call more than once.
     */
    function initLayout() {
        markActiveNavLink();
        markScrollableNav();
        updateFooterYear();
        mountSharedLayout();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initLayout, { once: true });
    } else {
        initLayout();
    }

    // Expose helpers for teammates and future page-specific scripts.
    window.CyberSafeLayout = {
        getCurrentPage: getCurrentPage,
        markActiveNavLink: markActiveNavLink,
        initLayout: initLayout
    };
})();
