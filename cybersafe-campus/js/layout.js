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
     * Shared nav HTML used as fallback when fetch() is not available
     * (e.g., opening HTML files directly with file:// protocol).
     */
    var FALLBACK_NAV_HTML = [
        '<nav class="site-nav" role="navigation">',
        '    <div class="nav-inner">',
        '        <a class="brand" href="index.html" aria-label="Go to home">',
        '            <img class="brand-logo" src="assets/images/brand-logo.png" alt="CyberSafe Campus logo">',
        '            <span class="brand-name">CyberSafe Campus</span>',
        '        </a>',
        '',
        '        <ul class="nav-links" role="menu">',
        '            <li><a href="index.html" data-track="nav_click">Home</a></li>',
        '            <li><a href="about.html" data-track="nav_click">About</a></li>',
        '            <li><a href="threats.html" data-track="nav_click">Threats</a></li>',
        '            <li><a href="resources.html" data-track="nav_click">Resources</a></li>',
        '            <li><a href="solution.html" data-track="nav_click">Solution</a></li>',
        '            <li><a href="quick-quiz.html" data-track="nav_click">Quick Quiz</a></li>',
        '            <li><a href="result.html" data-track="nav_click">Result</a></li>',
        '            <li><a href="connect.html" data-track="nav_click">Connect</a></li>',
        '        </ul>',
        '    </div>',
        '</nav>'
    ].join("\n");

    /**
     * Optional hook for rendering a shared nav from one place.
     * Tries fetch() first (Live Server), falls back to inline HTML for
     * direct file:// access. Keeps all pages in sync.
     */
    async function mountSharedLayout() {
        var containers = document.querySelectorAll("[data-shared-nav]");
        if (!containers.length) {
            return;
        }

        var navHtml = null;

        // Try fetch() first (works with Live Server / HTTP)
        try {
            var response = await fetch("components/nav.html");
            if (response.ok) {
                navHtml = await response.text();
            }
        } catch (error) {
            // fetch() blocked (e.g., file:// protocol) — fall through to fallback
        }

        // Fallback: use inline HTML
        if (!navHtml) {
            navHtml = FALLBACK_NAV_HTML;
        }

        containers.forEach(function (container) {
            container.innerHTML = navHtml;
        });

        // Re-run active-link marking after injection
        markActiveNavLink();
        markScrollableNav();
    }

    /**
     * Run all layout helpers. Safe to call more than once.
     */
    async function initLayout() {
        markActiveNavLink();
        markScrollableNav();
        updateFooterYear();
        await mountSharedLayout();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () {
            initLayout();
        }, { once: true });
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

/**
 * Threat accordion toggle logic - ensures only one threat card is open at a time.
 * Runs automatically on pages containing .threat-accordion.
 */
(function () {
    "use strict";

    var cards = document.querySelectorAll(".threat-accordion details");
    if (!cards.length) return;

    cards.forEach(function (card) {
        card.addEventListener("toggle", function () {
            if (card.open) {
                cards.forEach(function (other) {
                    if (other !== card) {
                        other.open = false;
                    }
                });
            }
        });
    });

    // Reveal scam-shot images when they load
    document.querySelectorAll(".scam-shot img[src]").forEach(function (img) {
        function reveal() {
            if (img.naturalWidth > 0) {
                img.closest(".scam-shot").classList.add("has-image");
            }
        }
        if (img.complete) {
            reveal();
        } else {
            img.addEventListener("load", reveal, { once: true });
        }
    });
})();

/**
 * Landing-page specific init - minimal, no heavy observers.
 */
function initLandingPage() {
    // Minimal init - just ensure nav is marked correctly on landing page.
    // No heavy observers or animations that cause lag.
}
