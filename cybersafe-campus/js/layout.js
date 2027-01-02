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
     * Shared nav HTML used as fallback when fetch() is not available
     * (e.g., opening HTML files directly with file:// protocol).
     */
    /**
     * Shared nav HTML used as fallback when fetch() is not available
     * (e.g., opening HTML files directly with file:// protocol).
     */
    var FALLBACK_NAV_HTML = [
        '<header class="side-nav-shell" role="banner">',
        '    <button type="button" class="hamburger-btn" id="hamburgerBtn" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="sideNavDrawer">',
        '        <span class="hamburger-lines" aria-hidden="true"><span></span><span></span><span></span></span>',
        '    </button>',
        '    <div class="side-nav-backdrop" id="sideNavBackdrop" hidden></div>',
        '    <nav class="side-nav-drawer" id="sideNavDrawer" aria-label="Primary pages" hidden>',
        '        <a class="drawer-brand" href="index.html" aria-label="Go to start">',
        '            <img class="brand-logo" src="assets/images/brand-logo.png" alt="CyberSafe Campus logo">',
        '            <span class="brand-name">CyberSafe Campus</span>',
        '        </a>',
        '        <ul class="nav-links" role="menu">',
        '            <li role="none"><a role="menuitem" href="index.html" data-track="nav_click">Start</a></li>',
        '            <li role="none"><a role="menuitem" href="threats.html" data-track="nav_click">Scam Types</a></li>',
        '            <li role="none"><a role="menuitem" href="resources.html" data-track="nav_click">Watch &amp; Tools</a></li>',
        '            <li role="none"><a role="menuitem" href="solution.html" data-track="nav_click">What to Do</a></li>',
        '            <li role="none"><a role="menuitem" href="quiz.html" data-track="nav_click">Final Quiz</a></li>',
        '            <li role="none"><a role="menuitem" href="takeaway.html" data-track="nav_click">Takeaway</a></li>',
        '            <li role="none"><a role="menuitem" href="connect.html" data-track="nav_click">Updates &amp; Feedback</a></li>',
        '        </ul>',
        '    </nav>',
        '</header>'
    ].join("\n");

    function bindDrawerToggle() {
        var btn = document.getElementById("hamburgerBtn");
        var drawer = document.getElementById("sideNavDrawer");
        var backdrop = document.getElementById("sideNavBackdrop");
        if (!btn || !drawer || btn.dataset.bound === "true") {
            return;
        }
        btn.dataset.bound = "true";

        function setOpen(isOpen) {
            btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
            drawer.hidden = !isOpen;
            if (backdrop) {
                backdrop.hidden = !isOpen;
            }
        }

        btn.addEventListener("click", function (e) {
            e.stopPropagation();
            var expanded = btn.getAttribute("aria-expanded") === "true";
            setOpen(!expanded);
        });

        if (backdrop) {
            backdrop.addEventListener("click", function () {
                setOpen(false);
            });
        }

        drawer.addEventListener("click", function (e) {
            if (e.target.closest("a")) {
                setOpen(false);
            }
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
                setOpen(false);
                btn.focus();
            }
        });
    }

    async function mountSharedLayout() {
        var containers = document.querySelectorAll("[data-shared-nav]");
        if (!containers.length) {
            bindDrawerToggle();
            return;
        }

        var navHtml = null;
        // Skip fetch on file:// protocol (CORS-blocked), use fallback HTML directly.
        if (location.protocol !== "file:") {
            try {
                var response = await fetch("components/nav.html");
                if (response.ok) {
                    navHtml = await response.text();
                }
            } catch (error) {
                // Fallback for offline access
            }
        }

        if (!navHtml) {
            navHtml = FALLBACK_NAV_HTML;
        }

        containers.forEach(function (container) {
            container.innerHTML = navHtml;
        });

        markActiveNavLink();
        markScrollableNav();
        bindDrawerToggle();
    }

    /**
     * Run all layout helpers. Safe to call more than once.
     */
    var FLOATING_NEXT_BTN_HTML = [
    '<a id="floatingNextBtn" class="floating-next-btn" href="#" aria-label="Go to next page">Next →</a>'
].join("");

function initFloatingNextButton() {
    var body = document.body;
    var nextHref = body.getAttribute("data-next-href");
    var prevHref = body.getAttribute("data-prev-href");

    if (!nextHref && !prevHref) {
        return;
    }

    var group = document.getElementById("floatingNavGroup");
    if (!group) {
        group = document.createElement("div");
        group.id = "floatingNavGroup";
        group.className = "floating-nav-group";
        body.appendChild(group);
    }

    if (prevHref) {
        var backBtn = document.getElementById("floatingBackBtn");
        if (!backBtn) {
            backBtn = document.createElement("a");
            backBtn.id = "floatingBackBtn";
            backBtn.className = "floating-next-btn floating-back-btn";
            backBtn.setAttribute("aria-label", "Go to previous page");
            backBtn.textContent = "← Back";
            group.appendChild(backBtn);
        }
        if (backBtn.getAttribute("href") !== prevHref) {
            backBtn.setAttribute("href", prevHref);
        }
    }

    if (nextHref) {
        var nextBtn = document.getElementById("floatingNextBtn");
        if (!nextBtn) {
            nextBtn = document.createElement("a");
            nextBtn.id = "floatingNextBtn";
            nextBtn.className = "floating-next-btn";
            nextBtn.setAttribute("aria-label", "Go to next page");
            nextBtn.textContent = "Next →";
            group.appendChild(nextBtn);
        }
        if (nextBtn.getAttribute("href") !== nextHref) {
            nextBtn.setAttribute("href", nextHref);
        }
    }
}

async function initLayout() {
    try { markActiveNavLink(); } catch (e) {}
    try { markScrollableNav(); } catch (e) {}
    try { updateFooterYear(); } catch (e) {}
    try { await mountSharedLayout(); } catch (e) {}
    try { await mountSharedFooter(); } catch (e) {}
    // Floating Next button must always run, even if nav/footer mounting fails.
    try { initFloatingNextButton(); } catch (e) {}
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

var FALLBACK_FOOTER_HTML = [
    '<footer class="site-footer footer-bordered" role="contentinfo">',
    '    <div class="container footer-inner">',
    '        <div class="footer-brand">',
    '            <img class="brand-logo small" src="assets/images/brand-logo.png" alt="CyberSafe Campus logo">',
    '            <div>',
    '                <p class="footer-name">CyberSafe Campus</p>',
    '                <p class="footer-note">Stay Smart, Stay Secure.</p>',
    '            </div>',
    '        </div>',
    '        <a class="footer-social" href="https://instagram.com" target="_blank" rel="noopener noreferrer" data-track="social_click">',
    '            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>',
    '            <span>Follow us</span>',
    '        </a>',
    '        <p class="footer-copy">&copy; <span data-footer-year>2026</span> CyberSafe Campus. All rights reserved.</p>',
    '    </div>',
    '</footer>'
].join("\n");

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

async function mountSharedFooter() {
    var containers = document.querySelectorAll("[data-shared-footer]");
    if (!containers.length) {
        return;
    }

    var footerHtml = null;
    // Skip fetch on file:// protocol (CORS-blocked), use fallback HTML directly.
    if (location.protocol !== "file:") {
        try {
            var response = await fetch("components/footer.html");
            if (response.ok) {
                footerHtml = await response.text();
            }
        } catch (error) {
            // Fallback for offline access
        }
    }

    if (!footerHtml) {
        footerHtml = FALLBACK_FOOTER_HTML;
    }

    containers.forEach(function (container) {
        container.innerHTML = footerHtml;
    });

    updateFooterYear();
}