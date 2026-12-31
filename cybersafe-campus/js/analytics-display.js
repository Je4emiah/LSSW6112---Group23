/**
 * analytics-display.js
 * ---------------------------------------------------------------------------
 * Auto-updates on-page numbers from GA4 events.
 * Reads quiz events from CyberSafeTrack (local session data) or, optionally,
 * from the GA4 Data API if you configure credentials later.
 *
 * Usage:
 *   <script src="js/analytics-display.js"></script>
 *   <div id="quiz-count">0</div>
 *   <div id="quiz-average">0%</div>
 */
(function () {
    "use strict";

    // Select elements that exist on the current page
    var quizCountEl = document.getElementById("quiz-count");
    var quizCompleteEl = document.getElementById("quiz-complete");
    var quizAverageEl = document.getElementById("quiz-average");

    // Nothing to update on this page
    if (!quizCountEl && !quizCompleteEl && !quizAverageEl) {
        return;
    }

    // Helper: read events from CyberSafeTrack (same-session data)
    function getLocalQuizStats() {
        if (!window.CyberSafeTrack || typeof window.CyberSafeTrack.getEvents !== "function") {
            return null;
        }

        var events = window.CyberSafeTrack.getEvents();
        var quizAnswers = events.filter(function (e) { return e.name === "quiz_answer"; });
        var quizCompletes = events.filter(function (e) { return e.name === "quiz_complete"; });

        var totalAnswers = quizAnswers.length;
        var totalCompletes = quizCompletes.length;
        var correctAnswers = quizAnswers.filter(function (e) {
            return e.payload && e.payload.correct === true;
        }).length;

        var average = totalAnswers > 0
            ? Math.round((correctAnswers / totalAnswers) * 100)
            : 0;

        return {
            total: totalCompletes || totalAnswers,
            completes: totalCompletes,
            average: average
        };
    }

    // Optional future: fetch from GA4 Reporting API
    // Requires: Google Cloud project, service account credentials, and CORS setup
    // function fetchGA4Stats() { ... }

    function updateNumbers() {
        var stats = getLocalQuizStats();

        if (!stats) {
            // No tracking data available yet; leave defaults
            return;
        }

        if (quizCountEl) {
            quizCountEl.textContent = stats.total;
        }
        if (quizCompleteEl) {
            quizCompleteEl.textContent = stats.completes;
        }
        if (quizAverageEl) {
            quizAverageEl.textContent = stats.average + "%";
        }
    }

    // Update once when DOM is ready
    document.addEventListener("DOMContentLoaded", function () {
        updateNumbers();
    });

    // Re-update when new quiz events are tracked
    if (window.CyberSafeTrack) {
        window.CyberSafeTrack.subscribe(function (event) {
            if (event.name === "quiz_answer" || event.name === "quiz_complete") {
                updateNumbers();
            }
        });
    }
})();