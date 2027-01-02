/**
 * trap-inspector.js
 * ---------------------------------------------------------------------------
 * Web Audio API sound effects + toggle logic for threat accordion cards
 * on threats.html. Extracted from inline <script> in threats.html.
 *
 * Public API: none (self-initializing on DOMContentLoaded)
 */
(function () {
    "use strict";

    var audioCtx = null;

    function getAudioContext() {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) {
            audioCtx = new Ctx();
        }
        if (audioCtx.state === "suspended") {
            audioCtx.resume().catch(function () { });
        }
        return audioCtx;
    }

    function playSpotSfx(isSpotted) {
        var ctx = getAudioContext();
        if (!ctx) return;

        var now = ctx.currentTime;
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();

        osc.type = "sine";
        if (isSpotted) {
            osc.frequency.setValueAtTime(520, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.11);
        } else {
            osc.frequency.setValueAtTime(720, now);
            osc.frequency.exponentialRampToValueAtTime(440, now + 0.09);
        }

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.09, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.12);
    }

    document.querySelectorAll(".trap-card").forEach(function (card) {
        var header = card.querySelector(".trap-card-header");
        var btn = card.querySelector(".trap-toggle-btn");
        var label = card.querySelector(".trap-btn-label");
        if (!header || !btn || !label) return;

        function toggleCard() {
            var opened = card.classList.toggle("is-revealed");
            btn.setAttribute("aria-expanded", opened ? "true" : "false");
            label.textContent = opened ? "Red Flag Spotted" : "Spot the Red Flag";
            playSpotSfx(opened);
        }

        header.addEventListener("click", toggleCard);
    });
})();
