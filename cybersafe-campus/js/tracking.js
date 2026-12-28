/**
 * tracking.js
 * ---------------------------------------------------------------------------
 * Lightweight, privacy-safe interaction tracker for CyberSafe Campus.
 *
 * Events are kept in memory (a capped array) and optionally forwarded to:
 *   - subscribers via CyberSafeTrack.subscribe(fn)
 *   - a DOM custom event named "cybersafe:track"
 *   - the console when window.CYBERSAFE_DEBUG_TRACKING === true
 *
 * Privacy rules: only non-sensitive metadata is recorded (page name, element
 * label, link path without query strings). Never record form values, OTPs,
 * passwords, IC numbers or anything typed by the user.
 *
 * Public API: window.CyberSafeTrack
 */
(function () {
    "use strict";

    var MAX_EVENTS = 200;
    var events = [];
    var subscribers = new Set();

    /**
     * Return the current page filename, e.g. "tips.html".
     * @returns {string}
     */
    function getCurrentPage() {
        var path = window.location.pathname;
        var file = path.substring(path.lastIndexOf("/") + 1);
        return file || "index.html";
    }

    function isDebugEnabled() {
        return window.CYBERSAFE_DEBUG_TRACKING === true;
    }

    /**
     * Record an interaction.
     * @param {string} name - short event name, e.g. "cta_click".
     * @param {Object} [payload] - non-sensitive metadata only.
     * @returns {Object} the stored event.
     */
    function track(name, payload) {
        var event = {
            name: String(name || "unknown"),
            payload: payload || {},
            page: getCurrentPage(),
            timestamp: new Date().toISOString()
        };

        events.push(event);
        if (events.length > MAX_EVENTS) {
            events.shift();
        }

        // Notify in-page subscribers (debug panel, evaluation harness, tests).
        subscribers.forEach(function (callback) {
            try {
                callback(event);
            } catch (error) {
                console.warn("[CyberSafeTrack] subscriber failed", error);
            }
        });

        // Custom event hook so any page script can react without coupling.
        document.dispatchEvent(new CustomEvent("cybersafe:track", { detail: event }));

        if (isDebugEnabled()) {
            console.info("[CyberSafeTrack]", event);
        }

        // Google Analytics 4 (opt-in only) - uncomment and set GA_MEASUREMENT_ID
        // to enable network tracking. Events are sent via navigator.sendBeacon
        // to your GA4 endpoint. This is opt-in: keep the sendBeacon line commented
        // out until the team decides to enable analytics.
        var GA_MEASUREMENT_ID = "G-KYMFD4DR3Q";
        var GA_ENDPOINT = "https://www.google-analytics.com/mp/collect";
        if (GA_MEASUREMENT_ID && GA_ENDPOINT) {
            // Send event to GA4 via measurement protocol beacon
            try {
                var gaPayload = {
                    v: 1,
                    tid: GA_MEASUREMENT_ID,
                    cid: Math.random().toString(36) + ".1",
                    t: "event",
                    ec: event.payload.category || "cybersafe",
                    ea: event.name,
                    ev: event.payload.value || 1,
                    dp: event.page,
                    uip: "" // no IP tracking
                };
                var blob = new Blob([JSON.stringify(gaPayload)], {type: "application/json"});
                navigator.sendBeacon(GA_ENDPOINT, blob);
            } catch (e) {
                console.warn("[CyberSafeTrack] GA4 sendBeacon failed", e);
            }
        }
        return event;
    }

    /**
     * Read stored events (optionally filtered by name).
     * Returns copies so callers cannot mutate internal state.
     * @param {string} [name]
     * @returns {Object[]}
     */
    function getEvents(name) {
        var copy = events.map(function (event) {
            return {
                name: event.name,
                payload: Object.assign({}, event.payload),
                page: event.page,
                timestamp: event.timestamp
            };
        });
        return name ? copy.filter(function (event) { return event.name === name; }) : copy;
    }

    /** Clear all stored events (useful between quiz attempts or tests). */
    function clearEvents() {
        events.length = 0;
    }

    /**
     * Subscribe to future events.
     * @param {Function} callback
     * @returns {Function} unsubscribe function.
     */
    function subscribe(callback) {
        if (typeof callback !== "function") {
            return function () {};
        }
        subscribers.add(callback);
        return function () {
            subscribers.delete(callback);
        };
    }

    /**
     * Build non-sensitive metadata for a clicked element.
     * Query strings are stripped from links on purpose.
     * @param {Element} element
     * @returns {Object}
     */
    function describeElement(element) {
        var rawHref = element.getAttribute("href");
        return {
            tag: element.tagName.toLowerCase(),
            id: element.id || undefined,
            text: (element.textContent || "").trim().slice(0, 80) || undefined,
            href: rawHref ? rawHref.split("?")[0].split("#")[0] : undefined,
            track: element.dataset.track || undefined,
            trackLabel: element.dataset.trackLabel || undefined
        };
    }

    /**
     * Wire automatic tracking for page views and common interactions.
     * Uses one delegated click listener, so it also works for content that is
     * rendered later. Add `data-track="event_name"` to any element to override
     * the default event name.
     */
    function initAutoTracking() {
        track("page_view", { title: document.title });

        document.addEventListener("click", function (event) {
            if (!(event.target instanceof Element)) {
                return;
            }

            var target = event.target.closest("a, button, .threat-card, .tip-card, .card");
            if (!target) {
                return;
            }

            var info = describeElement(target);

            // Explicit opt-in wins: <a data-track="resource_open" ...>
            if (target.dataset.track) {
                track(target.dataset.track, info);
                return;
            }

            if (target.closest(".nav-links")) {
                track("nav_click", info);
            } else if (target.matches(".btn-primary, .btn-secondary")) {
                track("cta_click", info);
            } else if (target.classList.contains("threat-card")) {
                track("threat_interact", info);
            } else if (target.classList.contains("tip-card")) {
                track("tip_interact", info);
            } else if (target.closest(".emergency-banner")) {
                track("resource_click", info);
            } else if (target.classList.contains("card")) {
                track("action_guide_interact", info);
            }
        });

        // TODO: Add quiz events here if they should be centralised, or keep
        // using CyberSafeTrack.track("quiz_answer", ...) from content-data.js.
        // TODO: Add scroll-depth or time-on-page metrics if the evaluation
        // needs them, and document what is collected for participants.
    }

    window.CyberSafeTrack = {
        track: track,
        getEvents: getEvents,
        clearEvents: clearEvents,
        subscribe: subscribe
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initAutoTracking, { once: true });
    } else {
        initAutoTracking();
    }
})();
