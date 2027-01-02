/**
 * feedback.js
 * ---------------------------------------------------------------------------
 * Privacy-safe 5-star feedback form logic for connect.html.
 * Extracted from inline <script> in connect.html.
 *
 * Sends feedback_submit event via CyberSafeTrack -> gtag.js (GA4).
 * Collects only star rating + optional message text (no name/email).
 *
 * Public API: none (self-initializing on DOMContentLoaded)
 */
(function () {
    "use strict";

    var ratingInputs = document.querySelectorAll('input[name="rating"]');
    var messageEl = document.getElementById("feedback-message");
    var submitBtn = document.getElementById("submit-feedback");
    var thankyouEl = document.getElementById("feedback-thankyou");
    var hintEl = document.getElementById("feedback-hint");

    var selectedRating = null;

    function showHint(text) {
        if (!hintEl) return;
        hintEl.textContent = text;
        hintEl.hidden = false;
    }

    function clearHint() {
        if (!hintEl) return;
        hintEl.hidden = true;
        hintEl.textContent = "";
    }

    ratingInputs.forEach(function (input) {
        input.addEventListener("change", function () {
            selectedRating = parseInt(this.value, 10);
            clearHint();
        });
    });

    submitBtn.addEventListener("click", function () {
        var message = messageEl ? messageEl.value.trim() : "";

        if (!selectedRating) {
            // Give visible, screen-reader-announced feedback instead of a silent no-op
            showHint("Please select a star rating before sending your feedback.");
            return;
        }

        clearHint();

        // Track via CyberSafeTrack -> GA4 (gtag.js)
        if (window.CyberSafeTrack) {
            window.CyberSafeTrack.track("feedback_submit", {
                rating: selectedRating,
                message: message || ""
            });
        }

        // Show thank you
        if (submitBtn) submitBtn.style.display = "none";
        if (thankyouEl) thankyouEl.style.display = "block";

        // Reset form
        ratingInputs.forEach(function (input) { input.checked = false; });
        if (messageEl) messageEl.value = "";
        selectedRating = null;
    });
})();
